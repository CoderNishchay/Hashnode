
import dotenv from "dotenv";
import mongoose from "mongoose";
import slugify from "slugify";

import connectDB from "./config/db.js";
import Post from "./models/Post.js";
import Tag from "./models/Tag.js";

dotenv.config();

const migrateTags = async () => {
  try {
    await connectDB();

    // Read directly from MongoDB to preserve original string values
    const posts = await Post.collection.find({}).toArray();

    let migratedPosts = 0;
    let createdTags = 0;
    let reusedTags = 0;
    let alreadyMigratedPosts = 0;

    for (const post of posts) {
      const tagIds = [];
      let hadOldStringTags = false;

      for (const oldTag of post.tags || []) {
        // Preserve references that are already ObjectIds
        if (oldTag instanceof mongoose.Types.ObjectId) {
          tagIds.push(oldTag);
          continue;
        }

        if (typeof oldTag !== "string") {
          throw new Error(
            `Invalid tag format in post: ${post.title}`
          );
        }

        hadOldStringTags = true;

        const name = oldTag.trim().toLowerCase();

        if (!name) continue;

        const slug = slugify(name, {
          lower: true,
          strict: true,
          trim: true,
        });

        if (!slug) continue;

        let tag = await Tag.findOne({ slug });

        if (!tag) {
          try {
            tag = await Tag.create({ name, slug });
            createdTags++;
          } catch (error) {
            if (error.code === 11000) {
              tag = await Tag.findOne({ slug });
            } else {
              throw error;
            }
          }
        } else {
          reusedTags++;
        }

        if (tag) {
          tagIds.push(tag._id);
        }
      }

      // Remove duplicate references
      const uniqueTagIds = [
        ...new Map(
          tagIds.map((id) => [id.toString(), id])
        ).values(),
      ];

      // Update only when old string tags were found
      if (hadOldStringTags) {
        await Post.collection.updateOne(
          { _id: post._id },
          {
            $set: {
              tags: uniqueTagIds,
            },
          }
        );

        migratedPosts++;
      } else {
        alreadyMigratedPosts++;
      }
    }

    console.log("\nTag migration completed successfully!");
    console.log("Total posts checked:", posts.length);
    console.log("Posts migrated:", migratedPosts);
    console.log("Already migrated posts:", alreadyMigratedPosts);
    console.log("New tags created:", createdTags);
    console.log("Existing tags reused:", reusedTags);

    const allTags = await Tag.find()
      .select("name slug")
      .sort({ name: 1 })
      .lean();

    console.log("\nTags in database:");
    console.log(JSON.stringify(allTags, null, 2));

  } catch (error) {
    console.error("\nTag migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

migrateTags();
