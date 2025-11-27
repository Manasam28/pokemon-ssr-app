'use client';

interface Props {
  avatarUrl: string;
  setAvatar: (value: string) => void;
  error?: string;
  isEditing: boolean;
  previewFallback?: string;
}

const ProfileAvatar = ({
  avatarUrl,
  setAvatar,
  error,
  isEditing,
  previewFallback,
}: Props) => (
  <div className="flex flex-col items-center">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={avatarUrl || previewFallback || 'https://via.placeholder.com/120'}
      alt="avatar"
      className="w-24 h-24 rounded-full border object-cover mb-2"
    />
    {isEditing && (
      <div className="w-full">
        <input
          type="text"
          value={avatarUrl}
          onChange={(e) => setAvatar(e.target.value)}
          className="border p-2 rounded w-full"
          placeholder="Avatar URL"
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    )}
  </div>
);

export default ProfileAvatar;
