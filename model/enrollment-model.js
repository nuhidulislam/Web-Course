import mongoose, { Schema } from "mongoose";

const enrollmentSchema = new Schema({
  enrollment_date: {
    required: true,
    type: Date,
  },

  status: {
    required: true,
    type: String,
  },

  completion_date: {
    required: false,
    type: Date,
  },

  method: {
    required: true,
    type: String,
  },

  course: { type: Schema.ObjectId, ref: "Course" },

  student: { type: Schema.ObjectId, ref: "User" },
});

export const Enrollment =
  mongoose.models.Enrollment ?? mongoose.model("Enrollment", enrollmentSchema);

{
  /* <div>
  এটা Mongoose schema-তে এক ধরনের relationship (reference) তৈরি করছে।
মানে, Enrollment ডকুমেন্টের course ফিল্ডে অন্য collection (Course collection)-এর একটি ডকুমেন্টের _id রাখা হবে।

2️⃣ ভেঙে দেখা যাক
type: Schema.ObjectId
এটা বলছে যে course ফিল্ডে MongoDB-এর ObjectId রাখা হবে।

ObjectId হচ্ছে MongoDB ডকুমেন্টের ইউনিক আইডি, যা _id ফিল্ডে থাকে।

ObjectId দেখতে এরকম:

507f1f77bcf86cd799439011
এখানে তুমি শুধু _id রাখছো, পুরো Course ডেটা না।

ref: "Course"
ref বলে দিচ্ছে, এই ObjectId কোন মডেলের ডকুমেন্টকে রেফার করছে।

"Course" মানে এটা Course মডেলের ডকুমেন্ট (যেটা তুমি আলাদাভাবে ডিফাইন করেছো) এর সাথে সম্পর্কিত।

Mongoose-এ ref ব্যবহার করে তুমি পরে populate() মেথড দিয়ে সেই ডকুমেন্টের পুরো ডেটা এনে নিতে পারবে।

3️⃣ কিভাবে কাজ করে — উদাহরণ
ধরো তোমার Course collection-এ একটা ডকুমেন্ট আছে:


{
  _id: ObjectId("64f2a5c91f4e5a12ab123456"),
  title: "JavaScript Basics",
  duration: "4 weeks"
}
Enrollment ডকুমেন্ট হতে পারে:


{
  _id: ObjectId("64f2a5c91f4e5a12ab654321"),
  enrollment_date: "2025-08-12",
  status: "active",
  method: "online",
  course: ObjectId("64f2a5c91f4e5a12ab123456"), // Course-এর _id
  student: ObjectId("64f2a5c91f4e5a12ab999999") // User-এর _id
}
এখানে course ফিল্ডে শুধুমাত্র Course-এর _id রাখা আছে, পুরো কোর্স ডেটা না।

4️⃣ Populate ব্যবহার করে ডেটা আনা
যখন তুমি ডেটা পড়বে:

const enrollment = await Enrollment.findOne().populate("course");
console.log(enrollment);
তখন রেজাল্ট হবে:

{
  _id: "64f2a5c91f4e5a12ab654321",
  enrollment_date: "2025-08-12",
  status: "active",
  method: "online",
  course: {
    _id: "64f2a5c91f4e5a12ab123456",
    title: "JavaScript Basics",
    duration: "4 weeks"
  },
  student: "64f2a5c91f4e5a12ab999999"
}
📌 এবার course ফিল্ডে শুধু আইডি নয়, বরং পুরো Course অবজেক্ট চলে এসেছে।

5️⃣ সংক্ষেপে
type: Schema.ObjectId → এখানে MongoDB ObjectId রাখা হবে

ref: "Course" → এই ObjectId আসলে Course মডেলের ডকুমেন্টের _id

এর ফলে Enrollment আর Course-এর মধ্যে একটি সম্পর্ক (relation) তৈরি হয়

.populate() ব্যবহার করলে সম্পর্কিত ডকুমেন্টের ডেটা সরাসরি পাওয়া যায়
</div> */
}
