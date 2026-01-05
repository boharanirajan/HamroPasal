import { FiEdit } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import Summaryapi from "../common";
import { setUserDetails } from "../Store/userSlice";
import ImageToBase64 from "../helpers/ImageTobase64";
import { toast } from "react-toastify";

const Profile = () => {
  const user = useSelector((state) => state?.user?.user);
  const dispatch = useDispatch();
  const token = useSelector((state) => state?.user?.token); // Get token from Redux

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    address: user?.address || "",
    profilePic: user?.profilePic || "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [previewPic, setPreviewPic] = useState(formData.profilePic);
  const [isLoading, setIsLoading] = useState(false);

  const updatedText = user?.updatedAt
    ? `${formatDistanceToNow(new Date(user.updatedAt), { addSuffix: true })}`
    : "Recently updated";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image size should be less than 2MB");
        return;
      }
      
      // Validate file type
      if (!file.type.startsWith("image/jpeg") && !file.type.startsWith("image/png")) {
        toast.error("Only JPEG or PNG images allowed");
        return;
      }
      
      const base64 = await ImageToBase64(file);
      setFormData((prev) => ({ ...prev, profilePic: base64 }));
      setPreviewPic(base64);
    }
  };

  const handleSave = async () => {
  

    setIsLoading(true);
    try {
      const res = await fetch(Summaryapi.updateProfile.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, // Add authorization header
        },
        credentials: "include", // If using cookies
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      
      if (!result.error) {
        // Dispatch the updated user data
        dispatch(setUserDetails(result.data));
        
        // Update local state with the response data
        setFormData({
          name: result.data.name,
          email: result.data.email,
          address: result.data.address,
          profilePic: result.data.profilePic,
        });
        setPreviewPic(result.data.profilePic);
        
        toast.success("Profile updated successfully!");
        setIsEditing(false);
      } else {
        toast.error("Update failed: " + result.message);
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Server error updating profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      address: user?.address || "",
      profilePic: user?.profilePic || "",
    });
    setPreviewPic(user?.profilePic || "");
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 bg-white rounded-xl shadow-md relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Profile Information</h1>
          <p className="text-gray-500 text-sm mt-1">
            {new Date().toLocaleDateString("en-US", {
              weekday: "short",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 font-medium rounded-lg hover:bg-blue-200 transition-colors"
          >
            <FiEdit />
            <span>Edit</span>
          </button>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Left: Profile Picture */}
        <div className="w-full md:w-1/3 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img
              src={previewPic || "/default-profile.png"}
              alt="Profile"
              className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg"
            />
          </div>
          <h2 className="text-xl font-semibold text-gray-800">{formData.name}</h2>
          <p className="text-sm text-gray-500 mt-1">{user?.role}</p>
        </div>

        {/* Right: Form Fields */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          {/* Name */}
          <div className="bg-gray-50 p-5 rounded-lg shadow-sm">
            <p className="text-sm text-gray-500 mb-1">Name</p>
            {isEditing ? (
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLoading}
              />
            ) : (
              <p className="font-medium text-gray-800">{formData.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="bg-gray-50 p-5 rounded-lg shadow-sm">
            <div className="flex justify-between items-start">
              <div className="w-full">
                <p className="text-sm text-gray-500 mb-1">Email</p>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border rounded px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                ) : (
                  <p className="font-medium text-gray-800">{formData.email}</p>
                )}
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                {updatedText}
              </span>
            </div>
          </div>

          {/* Address */}
          <div className="bg-gray-50 p-5 rounded-lg shadow-sm">
            <p className="text-sm text-gray-500 mb-1">Address</p>
            {isEditing ? (
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
                disabled={isLoading}
              />
            ) : (
              <p className="font-medium text-gray-800">{formData.address}</p>
            )}
          </div>

          {/* Upload Image */}
          {isEditing && (
            <div className="bg-gray-50 p-5 rounded-lg shadow-sm">
              <p className="text-sm text-gray-500 mb-1">Profile Picture</p>
              <input
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                onChange={handleFileChange}
                className="text-sm text-gray-700"
                disabled={isLoading}
              />
              <p className="text-xs text-gray-400 mt-1">Max size: 2MB (JPEG/PNG only)</p>
            </div>
          )}

          {/* Buttons */}
          {isEditing && (
            <div className="flex gap-4 mt-4">
              <button
                onClick={handleSave}
                disabled={isLoading}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isLoading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white"
                }`}
              >
                {isLoading ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={handleCancel}
                disabled={isLoading}
                className="text-gray-600 hover:underline disabled:text-gray-400"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;