import {
  ArrowLeft,
  Ellipsis,
  ExternalLink,
  FolderPlus,
  Plus,
  Share2,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import LinkSection from "@/components/LinkSection";
import DesignDialog from "@/components/DesignDialog";
import ProfileAvatar from "@/components/ProfileAvatar";

import { useAppDispatch, useAppSelector } from "../app/hooks";

import { getUserLinks } from "../features/links/linksApi";
import { addLink } from "@/features/links/linksSlice";
import AddLinkDialog from "@/components/AddLinkDialog";

const EditProfile = () => {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { user, loading: authLoading } = useAppSelector((state) => state.auth);

  const {
    links,

    loading: linksLoading,
    error: linksError,
  } = useAppSelector((state) => state.links);

  // ==========================================
  // LOAD LINKS
  // ==========================================

  useEffect(() => {
    if (!user) return;

    dispatch(getUserLinks());
  }, [dispatch, user]);

  // ==========================================
  // SHARE PROFILE
  // ==========================================

  const handleShare = async () => {
    if (!user) return;

    // Change this later if you use a custom
    // public username/domain structure.
    const profileUrl = `${window.location.origin}/${user.name}`;

    try {
      await navigator.clipboard.writeText(profileUrl);

      // Replace with toast later
      alert("Profile link copied!");
    } catch (error) {
      console.error("Failed to copy profile URL:", error);
    }
  };

  // ==========================================
  // LOADING AUTH
  // ==========================================

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFFF6]">
        <div className="text-sm text-[#737B75]">Loading...</div>
      </main>
    );
  }

  // ==========================================
  // NOT AUTHENTICATED
  // ==========================================

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFFF6] px-5">
        <div className="w-full max-w-sm rounded-2xl border bg-white p-8 text-center">
          <h1 className="font-serif text-3xl">You're not logged in</h1>

          <p className="mt-3 text-sm text-gray-500">
            Log in to manage your Linkora page.
          </p>

          <Button
            onClick={() => navigate("/login")}
            className="mt-6 w-full rounded-full bg-[#96B696] text-[#102016] hover:bg-[#86A886]"
          >
            Log in
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFFF6] pb-12">
      {/* ==================================================
          HEADER
      ================================================== */}

      <header className="sticky top-0 z-30 flex h-[64px] items-center justify-between border-b border-[#111B15]/10 bg-[#FFFFF6]/90 px-4 backdrop-blur-md sm:h-[72px] sm:px-6">
        {/* LEFT */}

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/5 sm:h-10 sm:w-10"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <h1 className="font-display text-xl font-semibold sm:text-2xl">
            Links
          </h1>
        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200 sm:h-10 sm:w-10"
            aria-label="More options"
          >
            <Ellipsis className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200 sm:h-10 sm:w-10"
            aria-label="Share profile"
          >
            <Share2 className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* ==================================================
          CONTENT
      ================================================== */}

      <div className="mx-auto w-full max-w-3xl">
        {/* ==================================================
            PROFILE
        ================================================== */}

        <section className="px-5 pt-7 sm:px-8 sm:pt-10">
          <div className="flex items-center gap-4 sm:gap-5">
            {/* Avatar */}

            <ProfileAvatar
              imageUrl={user.avatar || undefined}
              username={user.name}
            />

            {/* User details */}

            <div className="min-w-0 flex-1">
              <h2 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
                {user.name}
              </h2>

              <p className="mt-1 truncate text-sm text-gray-500">
                {user.email}
              </p>

              {/* Socials */}

              <div className="mt-3 flex items-center gap-2">
                {user.instagram && (
                  <a
                    href={user.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border bg-white transition hover:bg-gray-50"
                  >
                    <img
                      src="/icon/insta.svg"
                      alt="Instagram"
                      className="h-6 w-6"
                    />
                  </a>
                )}

                {/* Add social */}

                <Button
                  variant="secondary"
                  size="icon"
                  className="h-10 w-10 rounded-full"
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================
            ACTION BUTTONS
        ================================================== */}

        <section className="px-5 pt-7 sm:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Button
              variant="secondary"
              className="h-11 rounded-full font-medium sm:h-12"
            >
              <FolderPlus className="mr-2 h-5 w-5" />

              <span>Add collection</span>
            </Button>

            <AddLinkDialog />
          </div>
        </section>

        {/* ==================================================
            LINKS
        ================================================== */}

        <section className="px-5 pb-8 pt-8 sm:px-8">
          {/* Heading */}

          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#58635B]">Your links</h2>

            <span className="text-xs text-[#9AA29C]">
              {links.length} {links.length === 1 ? "link" : "links"}
            </span>
          </div>

          {/* Loading */}

          {linksLoading && (
            <div className="rounded-2xl border border-black/5 bg-white p-10 text-center">
              <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-gray-200 border-t-[#B01747]" />

              <p className="mt-3 text-sm text-gray-500">
                Loading your links...
              </p>
            </div>
          )}

          {/* Error */}

          {!linksLoading && linksError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <p className="text-sm text-red-600">{linksError}</p>
            </div>
          )}

          {/* Empty state */}

          {!linksLoading && !linksError && links.length === 0 && (
            <div className="rounded-2xl border border-dashed border-black/10 bg-white p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <ExternalLink className="h-5 w-5 text-gray-400" />
              </div>

              <h3 className="mt-4 font-semibold">No links yet</h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                Add your first link and start building your Linkora page.
              </p>

              <AddLinkDialog />
            </div>
          )}

          {/* Link list */}

          {!linksLoading && !linksError && links.length > 0 && (
            <div className="space-y-3 sm:space-y-4">
              {links.map((link) => (
                <LinkSection
                  key={link._id}
                  title={link.title}
                  url={link.url}
                  image={link.image || "we don't know"}
                />
              ))}
            </div>
          )}
        </section>

        {/* ==================================================
            DESIGN
        ================================================== */}

        <DesignDialog />
      </div>
    </main>
  );
};

export default EditProfile;
