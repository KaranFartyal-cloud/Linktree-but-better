import { User } from "lucide-react";
import React from "react";
interface ProfileAvatarProps {
  imageUrl?: string | null;
  username: string;
}

const ProfileAvatar = ({ imageUrl, username }: ProfileAvatarProps) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Handle the file upload logic here
      console.log("Selected file:", file);
    }
  };

  return (
    <div>
      <div onClick={() => inputRef.current?.click()}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={username}
            className="h-16 w-16 rounded-full object-cover"
          />
        ) : (
          <img src={""}  className="h-16 w-16 rounded-full object-cover" />
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFile}
      />
    </div>
  );
};

export default ProfileAvatar;
