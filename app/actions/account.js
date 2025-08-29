"use server";

import { User } from "@/model/user-model";
import { validatePassword } from "@/queries/users";
import { revalidatePath } from "next/cache";

export async function updateUserInfo(email, updatedData) {
  try {
    const filter = { email: email };
    await User.findOneAndUpdate(filter, updatedData);
    revalidatePath("/account");
  } catch (error) {
    throw new Error(error);
  }
}

export async function changePassword(email, oldPassword, newPassword) {
  const isMatch = await validatePassword(email, oldPassword);

  if (!isMatch) {
    throw new Error("Please enter a valid current password");
  }

  const filter = { email: email };

  // const hashedPassword = await bcrypt.hash(newPassword, 5);
  const dataToUpdate = {
    password: newPassword,
  };

  try {
    await User.findOneAndUpdate(filter, dataToUpdate);
//     <div>
//       তুমি findOneAndUpdate(filter, dataToUpdate) ব্যবহার করছো
// যেমন:

// await User.findOneAndUpdate(filter, { password: newPassword });
// MongoDB-তে যখন তুমি আপডেট করার সময় $set অপারেটর না লিখে শুধু অবজেক্ট পাঠাও, Mongoose ডিফল্টভাবে ওই অবজেক্টকে $set হিসাবে নেয়।

// মানে, পুরো ডকুমেন্ট রিপ্লেস হয় না, শুধু উল্লেখ করা ফিল্ড আপডেট হয়, বাকি ফিল্ড যেমন ছিল তেমনই থাকে।

// 📌 উদাহরণ:


// { name: "John", email: "john@example.com", password: "123" }
// যদি তুমি চালাও:

// findOneAndUpdate({ email: "john@example.com" }, { password: "456" })
// তাহলে রেজাল্ট হবে:


// { name: "John", email: "john@example.com", password: "456" }
// বাকি name আর email অপরিবর্তিত থাকবে।

// তাহলে স্প্রেড অপারেটর কেন লাগেনি?
// কারণ তুমি এখানে পুরো অবজেক্ট রিপ্লেস করছো না, শুধু যেটা পাঠাচ্ছো সেই ফিল্ডই আপডেট হচ্ছে।
//     </div>
    revalidatePath("/account");
  } catch (error) {
    throw new Error(error);
  }
}
