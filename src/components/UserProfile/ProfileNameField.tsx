import React from 'react';

interface Props {
  value: string;
  setValue: (v: string) => void;
  error?: string;
  isEditing: boolean;
}

const ProfileNameField = ({ value, setValue, error, isEditing }: Props) => (
  <div className="mb-2">
    <label className="block text-sm font-medium text-gray-700" htmlFor="profile-name">
      Name
    </label>
    {isEditing ? (
      <>
        <input
          id="profile-name"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border p-2 rounded w-full mt-1"
          placeholder="Enter your name"
        />
        {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      </>
    ) : (
      <p className="text-lg font-semibold mt-1">{value}</p>
    )}
  </div>
);

export default ProfileNameField;
