export const replaceMongoIdInArray = (array) => {
  const mappedArray = array
    .map((item) => {
      return {
        id: item._id.toString(),
        ...item,
      };
    })
    .map(({ _id, ...rest }) => rest);

  return mappedArray;
};

export const replaceMongoIdInObject = (obj) => {
  if (!obj) return null;

  const { _id, ...updatedObj } = { ...obj, id: obj._id.toString() };
  //     <div>
  //       ঠিক আছে, আমি তোমাকে এই লাইনটা —
  // const { _id, ...updatedObj } = { ...obj, id: obj._id.toString() };
  // ```

  // একদম **ধাপে ধাপে** ও **উদাহরণসহ** বুঝিয়ে দিচ্ছি।

  // ## 1️⃣ প্রথমে বোঝা যাক কোডের উদ্দেশ্য

  // MongoDB ডকুমেন্টে ডিফল্টভাবে **`_id`** নামে একটি ফিল্ড থাকে, যেটা একটি **ObjectId** (সরাসরি string না)।
  // ফ্রন্টএন্ডে বা API রেসপন্সে অনেক সময় `_id` নামের বদলে **`id`** নাম ব্যবহার করা হয়, এবং ObjectId-কে string আকারে পাঠানো হয়।

  // এই কোডটা মূলত করছে —

  // * `_id` থেকে একটি `id` string তৈরি করছে
  // * `_id` ফিল্ড বাদ দিচ্ছে
  // * বাকি সব ফিল্ড রেখে নতুন অবজেক্ট ফিরিয়ে দিচ্ছে

  // ## 2️⃣ ভেঙে দেখা যাক

  // ### ধাপ 1 — `{ ...obj, id: obj._id.toString() }`

  // * `...obj` মানে obj-এর সব প্রোপার্টি কপি করো
  // * তারপর **`id`** নামে নতুন প্রোপার্টি যোগ করো, যার ভ্যালু হবে `_id` কে string-এ রূপান্তর করে
  // * এতে `_id` ফিল্ড এখনও থাকবে, কারণ এখনো সেটা বাদ দেওয়া হয়নি

  // 📌 **উদাহরণ:**

  // const obj = { _id: ObjectId("507f1f77bcf86cd799439011"), name: "John" };

  // const step1 = { ...obj, id: obj._id.toString() };
  // // step1 হবে:
  // // {
  // //   _id: ObjectId("507f1f77bcf86cd799439011"),
  // //   name: "John",
  // //   id: "507f1f77bcf86cd799439011"
  // // }
  // ```

  // ---

  // ### ধাপ 2 — `const { _id, ...updatedObj } = step1;`

  // * এখানে **destructuring assignment** হচ্ছে
  // * `_id` ফিল্ড আলাদা করে নেওয়া হচ্ছে (যেন সেটা বাদ যায়)
  // * `...updatedObj`-এ বাকি সব প্রোপার্টি চলে যাচ্ছে

  // 📌 **উদাহরণ:**

  // ```js
  // const { _id, ...updatedObj } = {
  //   _id: ObjectId("507f1f77bcf86cd799439011"),
  //   name: "John",
  //   id: "507f1f77bcf86cd799439011"
  // };

  // // এখন _id-তে থাকবে ObjectId(...)
  // // updatedObj হবে:
  // // {
  // //   name: "John",
  // //   id: "507f1f77bcf86cd799439011"
  // // }
  // ```

  // ---

  // ## 3️⃣ চূড়ান্ত রেজাল্ট

  // `replaceMongoIdInObject(obj)` ফাংশন অবশেষে ফেরত দিচ্ছে:

  // { name: "John", id: "507f1f77bcf86cd799439011" }
  // ```

  // অর্থাৎ `_id` নেই, কিন্তু তার সমান string আকারে `id` আছে।

  // ---

  // ## 4️⃣ সংক্ষেপে কাজের ধাপ

  // 1. obj থেকে সব প্রোপার্টি কপি করো
  // 2. নতুন `id` প্রোপার্টি যোগ করো (`_id` কে string-এ রূপান্তর করে)
  // 3. `_id` ফিল্ড বাদ দাও
  // 4. বাকি ফিল্ডগুলো ফেরত দাও

  //     </div>
  return updatedObj;
};

export const getSlug = (title) => {
  if (!title) return null;

  const slug = title
    .toLowerCase()
    .replace(/ /g, -"")
    .replace(/[^\w-]+/g, "");

  return slug;
};
