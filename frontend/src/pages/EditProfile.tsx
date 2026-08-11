import { ArrowLeft, Ellipsis, FolderPlus, Plus, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import LinkSection from "@/components/LinkSection";
import DesignDialog from "@/components/DesignDialog";
import ProfileAvatar from "@/components/ProfileAvatar";

const EditProfile = () => {
  
  return (
    <main>
      <header className="flex items-center justify-between p-2">
        <div className="flex items-center gap-3">
          <ArrowLeft className="cursor-pointer" />
          <h1 className="font-display text-2xl">Links</h1>
        </div>

        <div className="flex gap-3">
          <button className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
            <Ellipsis />
          </button>

          <button className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
            <Share2 />
          </button>
        </div>
      </header>

      <section className="space-y-5 px-10 mt-8">
        {/* Profile */}
        <div className="flex items-center gap-5">
          {/* Avatar */}
          <ProfileAvatar
            imageUrl={"https://github.com/shadcn.png"}
            username={""}
            
          />

          {/* Username + Socials */}
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold tracking-tight">
              karanfartyal
            </h2>

            <div className="mt-2 flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-full"
              >
                <img
                  src="/icon/insta.svg"
                  alt="Instagram"
                  className="h-8 w-8"
                />
              </Button>

              <Button
                variant="secondary"
                size="icon"
                className="h-11 w-11 rounded-full"
              >
                <Plus className="size-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            variant="secondary"
            className="h-12 rounded-full  font-medium"
          >
            <FolderPlus className="mr-2 h-5 w-5" />
            Add collection
          </Button>

          <Button className="h-12 rounded-full  font-medium">
            <Plus className="mr-1 h-5 w-5" />
            Add
          </Button>
        </div>
      </section>

      {/* Links section */}
      <section className="px-10  mt-8 space-y-4">
        <LinkSection
          title="My Website"
          url="www.karanfartyal.com"
          image="https://github.com/shadcn.png"
          clicks={100}
        />

        <LinkSection
          title="His Website"
          url="www.niggafartyal.com"
          image="https://github.com/shadcn.png"
          clicks={200}
        />
      </section>

      <DesignDialog />
    </main>
  );
};

export default EditProfile;
