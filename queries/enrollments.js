import { replaceMongoIdInArray } from "@/lib/convertData";
import { Course } from "@/model/course-model";
import { Enrollment } from "@/model/enrollment-model";

export async function getEnrollmentsForCourse(courseId) {
  const enrollments = await Enrollment.find({ course: courseId }).lean();
  return replaceMongoIdInArray(enrollments);
}

export async function getEnrollmentsForUser(userId) {
  try {
    const enrollments = await Enrollment.find({ student: userId })
      .populate({
        path: "course",
        model: Course,
      })
      .lean();
    return replaceMongoIdInArray(enrollments);
  } catch (err) {
    throw new Error(err);
  }
}

/* <div>
  1️⃣ প্রথমে .populate() এর কাজ
MongoDB-তে যখন তুমি কোনো ফিল্ডে ObjectId reference রাখো (যেমন তোমার Enrollment স্কিমায় course), তখন সেই ফিল্ডে শুধু আইডি থাকে, পুরো ডকুমেন্ট থাকে না।

.populate() ব্যবহার করলে Mongoose ওই ObjectId দিয়ে সম্পর্কিত (referenced) ডকুমেন্টটা খুঁজে এনে পুরো অবজেক্ট আকারে বসিয়ে দেয়।

2️⃣ এখানে path: "course" মানে কী
js
Copy
Edit
path: "course"
path হলো সেই ফিল্ডের নাম যেখানে তুমি ObjectId রেখেছো।

তোমার Enrollment স্কিমায় course ফিল্ডে Course মডেলের _id থাকে:

js
Copy
Edit
course: { type: Schema.ObjectId, ref: "Course" }
path: "course" বলছে: "এই course ফিল্ডে যা ObjectId আছে, সেটা populate করো।"

3️⃣ এখানে model: Course মানে কী
js
Copy
Edit
model: Course
এখানে Mongoose-কে বলা হচ্ছে যে এই course ফিল্ড যে ObjectId রেফার করছে, সেটা Course মডেল থেকে আসছে।

যদিও স্কিমায় ref: "Course" দেওয়া থাকলে model নাম না দিলেও চলত, কিন্তু এখানে স্পষ্ট করে দেওয়া হয়েছে।

4️⃣ .lean() এর কাজ
Mongoose যখন ডেটা ফেরত দেয়, সেটা ডিফল্টভাবে Mongoose Document instance হয় (অনেক অতিরিক্ত মেথডসহ)।

.lean() দিলে রেজাল্ট সরাসরি plain JavaScript object আকারে আসে, যা:

দ্রুত হয় (কম প্রসেসিং লাগে)

JSON আউটপুট তৈরি করতে সুবিধা হয়

5️⃣ উদাহরণ
ধরো তোমার ডেটা আছে:

Course collection:

js
Copy
Edit
{
  _id: ObjectId("111"),
  title: "JavaScript Basics",
  duration: "4 weeks"
}
Enrollment collection:

js
Copy
Edit
{
  _id: ObjectId("999"),
  enrollment_date: "2025-08-12",
  status: "active",
  course: ObjectId("111"),  // শুধু Course-এর _id আছে
  student: ObjectId("222")
}
.populate({ path: "course", model: Course }) ছাড়া কুয়েরি:
js
Copy
Edit
[
  {
    _id: "999",
    enrollment_date: "2025-08-12",
    status: "active",
    course: "111", // শুধু আইডি
    student: "222"
  }
]
.populate({ path: "course", model: Course }) সহ কুয়েরি:
js
Copy
Edit
[
  {
    _id: "999",
    enrollment_date: "2025-08-12",
    status: "active",
    course: {
      _id: "111",
      title: "JavaScript Basics",
      duration: "4 weeks"
    },
    student: "222"
  }
]
এখানে course ফিল্ডে শুধু আইডি নয়, বরং পুরো কোর্স অবজেক্ট চলে এসেছে।

.lean() যুক্ত করলে:
এখন ডেটা হবে pure JS object আকারে, কোনো mongoose document method থাকবে না:

js
Copy
Edit
{
  _id: "999",
  enrollment_date: "2025-08-12",
  status: "active",
  course: {
    _id: "111",
    title: "JavaScript Basics",
    duration: "4 weeks"
  },
  student: "222"
}
✅ সংক্ষেপে

path: "course" → কোন ফিল্ডের ObjectId রেফারেন্স resolve করবে সেটা বলে দেয়

model: Course → সেই রেফারেন্স কোন মডেল থেকে আসছে সেটা বলে দেয়

.lean() → ডেটা mongoose ডকুমেন্ট না বানিয়ে সাধারণ object আকারে ফেরত দেয়
</div> */

export async function hasEnrollmentForCourse(courseId, studentId) {
  try {
    const enrollment = await Enrollment.findOne({
      course: courseId,
      student: studentId,
    })
      .populate({
        path: "course",
        model: Course,
      })
      .lean();

    if (!enrollment) return false;

    return true;
  } catch (error) {
    throw new Error(error);
  }
}

export async function enrollForCourse(courseId, userId, paymentMethod) {
  const newEnrollment = {
    course: courseId,
    student: userId,
    method: paymentMethod,
    enrollment_date: Date.now(),
    status: "not-started",
  };

  try {
    const response = await Enrollment.create(newEnrollment);
    return response;
  } catch (error) {
    throw new Error(error);
  }
}
