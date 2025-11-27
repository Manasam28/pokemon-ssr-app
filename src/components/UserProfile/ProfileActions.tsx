'use client';

interface Props {
  isEditing: boolean;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
}

const ProfileActions = ({ isEditing, onEdit, onSave, onCancel }: Props) => (
  <div className="mt-3 flex gap-2">
    {isEditing ? (
      <>
        <button
          type="button"
          onClick={onSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </>
    ) : (
      <button
        type="button"
        onClick={onEdit}
        className="bg-yellow-500 text-white px-4 py-2 rounded"
      >
        Edit Profile
      </button>
    )}
  </div>
);

export default ProfileActions;
