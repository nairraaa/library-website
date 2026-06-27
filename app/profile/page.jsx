"use client";

import React, { useState, useEffect } from "react";
import { User, ChevronDown, BookOpen } from "lucide-react";

export default function ProfileEditor() {
const [isEditing, setIsEditing] = useState(false);
const [profileData, setProfileData] = useState({
fullName: "Naira Ghaisani",
gender: "Female",
school: "SMK TARUNA BHAKTI",
grade: "Senior",
selectedClass: "Class XII",
photoUrl: null,
});

const [tempData, setTempData] = useState({ ...profileData });

// Load data dari localStorage saat komponen dimount
useEffect(() => {
const loadProfile = () => {
try {
const savedProfile = localStorage.getItem("user-profile");
if (savedProfile) {
    const savedData = JSON.parse(savedProfile);
    setProfileData(savedData);
    setTempData(savedData);
}
} catch (error) {
console.log("No saved profile found, using default");
}
};
loadProfile();
}, []);

const handleEdit = () => {
setIsEditing(true);
setTempData({ ...profileData });
};

const handleSave = () => {
try {
// Simpan ke localStorage
localStorage.setItem("user-profile", JSON.stringify(tempData));
setProfileData({ ...tempData });
setIsEditing(false);
alert("Profile berhasil disimpan! ✓");
} catch (error) {
console.error("Error saving profile:", error);
alert("Gagal menyimpan profile. Silakan coba lagi.");
}
};

const handleCancel = () => {
setTempData({ ...profileData });
setIsEditing(false);
};

const handlePhotoChange = (e) => {
const file = e.target.files[0];
if (file) {
const reader = new FileReader();
reader.onloadend = () => {
setTempData({ ...tempData, photoUrl: reader.result });
};
reader.readAsDataURL(file);
}
};

const classes = ["Class X", "Class XI", "Class XII"];

return (
<div className="min-h-screen bg-gray-50 p-4">
<div className="max-w-2xl mx-auto">
{/* Header */}
<div className="flex items-center gap-4 mb-8">
    <button
    onClick={() => window.history.back()}
    className="p-2 hover:bg-gray-100 rounded-lg"
    >
    ←
    </button>
    <h1 className="text-2xl font-bold">Personal Details</h1>
</div>

{/* Profile Card */}
<div className="bg-white rounded-2xl shadow-sm p-8">
    {/* Avatar Section */}
    <div className="flex flex-col items-center mb-8">
    <div className="relative mb-4">
        <div className="w-32 h-32 bg-gradient-to-br from-pink-200 to-pink-100 rounded-full flex items-center justify-center overflow-hidden">
        {tempData.photoUrl ? (
            <img
            src={tempData.photoUrl}
            alt="Profile"
            className="w-full h-full object-cover"
            />
        ) : (
            <User className="w-16 h-16 text-pink-400" />
        )}
        </div>
        {isEditing && (
        <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full cursor-pointer hover:bg-blue-600">
            <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
            />
            📷
        </label>
        )}
    </div>

    {/* Edit/Save Button */}
    {!isEditing ? (
        <button
        onClick={handleEdit}
        className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600"
        >
        Edit
        </button>
    ) : (
        <div className="flex gap-2">
        <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600"
        >
            Save
        </button>
        <button
            onClick={handleCancel}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-full hover:bg-gray-400"
        >
            Cancel
        </button>
        </div>
    )}
    </div>

    {/* Form Fields */}
    <div className="space-y-6">
    {/* Full Name */}
    <div>
        <label className="block text-sm font-medium mb-2">
        Full name
        </label>
        <input
        type="text"
        value={tempData.fullName}
        onChange={(e) =>
            setTempData({ ...tempData, fullName: e.target.value })
        }
        disabled={!isEditing}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
        />
    </div>

    {/* Gender */}
    <div>
        <label className="block text-sm font-medium mb-2">Gender</label>
        <div className="relative">
        <select
            value={tempData.gender}
            onChange={(e) =>
            setTempData({ ...tempData, gender: e.target.value })
            }
            disabled={!isEditing}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
        >
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
        </select>
        <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
    </div>

    {/* School */}
    <div>
        <label className="block text-sm font-medium mb-2">School</label>
        <input
        type="text"
        value={tempData.school}
        onChange={(e) =>
            setTempData({ ...tempData, school: e.target.value })
        }
        disabled={!isEditing}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
        />
    </div>

    {/* Grade Toggle */}
    <div>
        <label className="block text-sm font-medium mb-2">Grade</label>
        <div className="flex gap-2">
        <button
            onClick={() => setTempData({ ...tempData, grade: "Junior" })}
            disabled={!isEditing}
            className={`px-6 py-2 rounded-full ${
            tempData.grade === "Junior"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700"
            } ${!isEditing && "opacity-60"}`}
        >
            Junior
        </button>
        <button
            onClick={() => setTempData({ ...tempData, grade: "Senior" })}
            disabled={!isEditing}
            className={`px-6 py-2 rounded-full ${
            tempData.grade === "Senior"
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700"
            } ${!isEditing && "opacity-60"}`}
        >
            Senior
        </button>
        </div>
    </div>

    {/* Class Selection */}
    <div>
        <div className="grid grid-cols-3 gap-4">
        {classes.map((classOption) => (
            <button
            key={classOption}
            onClick={() =>
                setTempData({ ...tempData, selectedClass: classOption })
            }
            disabled={!isEditing}
            className={`p-6 border-2 rounded-xl flex flex-col items-center gap-2 transition-all ${
                tempData.selectedClass === classOption
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-blue-300"
            } ${!isEditing && "opacity-60"}`}
            >
            <BookOpen
                className={`w-6 h-6 ${
                tempData.selectedClass === classOption
                    ? "text-blue-500"
                    : "text-gray-400"
                }`}
            />
            <span className="font-medium">{classOption}</span>
            </button>
        ))}
        </div>
    </div>
    </div>
</div>
</div>
</div>
);
}
