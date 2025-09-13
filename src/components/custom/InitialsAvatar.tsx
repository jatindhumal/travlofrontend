"use client";

export default function InitialsAvatar({ name }: { name: string }) {
  // Get initials from name
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow text-blue-600 font-bold text-lg">
      {initials}
    </div>
  );
}
