"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui";
import { SocialLinksPopover } from "./SocialLinksPopover";
import { SocialLinkIcon } from "./SocialLinkIcon";
import { AnimatePresence, motion } from "framer-motion";
import {
  profileQueryOptions,
  useUpdateProfile,
  useUpdateProfileCover,
  useUpdateProfileAvatar,
  isTagTakenError,
} from "@/shared/hooks";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProfileEditSchema, type ProfileEditSchema } from "../model/useProfileEditSchema";
import { ProfileCover } from "./ProfileCover";
import { ProfileAvatar } from "./ProfileAvatar";
import { ProfileIdentity } from "./ProfileIdentity";
import { ProfileStats } from "./ProfileStats";
import { ProfileActions } from "./ProfileActions";
import { ProfileHeaderSkeleton } from "./ProfileHeaderSkeleton";
import { ProfileHeaderNotFound } from "./ProfileHeaderNotFound";

interface Props {
  isMyProfile: boolean;
  userId: string;
}

const filledSocialLinks = (links: string[]): string[] =>
  links.map((link) => link.trim()).filter((link) => link.length > 0);

export const ProfileHeader = ({ isMyProfile, userId }: Props) => {
  const t = useTranslations("collections.profile.validation");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [socialLinks, setSocialLinks] = useState<string[]>([]);

  const profileEditSchema = useProfileEditSchema();

  const { mutateAsync: updateProfile, isPending: isUpdating } = useUpdateProfile();
  const { mutateAsync: updateCover, isPending: isUpdatingCover } = useUpdateProfileCover();
  const { mutateAsync: updateAvatar, isPending: isUpdatingAvatar } = useUpdateProfileAvatar();

  const { data: profile, isPending, isError } = useQuery(profileQueryOptions({ userId }));

  const form = useForm<ProfileEditSchema>({
    resolver: zodResolver(profileEditSchema),
    mode: "onChange",
    defaultValues: {
      nickname: "",
      tag: "",
      bio: "",
    },
  });

  useEffect(() => {
    if (!isMyProfile) setIsEditing(false);
  }, [isMyProfile]);

  if (isPending) return <ProfileHeaderSkeleton />;

  if (isError || !profile?.userId) return <ProfileHeaderNotFound />;

  const { tag, bio, socialUrls, coverUrl, nickname } = profile;

  const handleStartEdit = (): void => {
    form.reset({ nickname, tag, bio });
    setSocialLinks(Array.isArray(socialUrls) ? socialUrls : []);
    setIsEditing(true);
  };

  const handleCancelEdit = (): void => {
    form.reset();
    setIsEditing(false);
  };

  const handleSubmitUpdate = async (profileData: ProfileEditSchema): Promise<void> => {
    const nextLinks = filledSocialLinks(socialLinks);

    try {
      await updateProfile({ ...profileData, socialUrls: nextLinks });
      setSocialLinks(nextLinks);
      setIsEditing(false);
    } catch (error) {
      if (!isTagTakenError(error)) throw error;

      form.setError("tag", { message: t("tagTaken") });
    }
  };

  const urls = filledSocialLinks(isEditing ? socialLinks : (socialUrls ?? []));
  const isSaving = isUpdatingAvatar || isUpdatingCover || isUpdating;

  return (
    <header className="relative overflow-hidden rounded-3xl border border-border bg-surface">
      <ProfileCover
        userId={userId}
        coverUrl={coverUrl}
        isMyProfile={isMyProfile}
        isUpdatingCover={isUpdatingCover}
        onUpdateCover={updateCover}
      />

      <div className="relative z-10 -mt-20 min-w-0 px-4 pb-5 sm:px-8 sm:pb-8 lg:px-10">
        <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
          <ProfileAvatar
            isMyProfile={isMyProfile}
            onUpdateAvatar={updateAvatar}
            isUpdatingAvatar={isUpdatingAvatar}
            profile={profile}
            isEditing={isEditing}
          />

          <div className="flex min-w-0 flex-1 flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <ProfileIdentity
              isEditing={isEditing}
              profile={profile}
              form={form}
              handleSubmitUpdate={handleSubmitUpdate}
            />

            <div className="flex min-w-0 flex-col items-start gap-3 lg:shrink-0 lg:items-end">
              {urls.length > 0 && (
                <ul className="flex min-w-0 max-w-full flex-wrap items-center gap-1">
                  {urls.map((url, index) => (
                    <li key={index}>
                      <Button
                        asChild
                        variant="transparent"
                        size="icon"
                        className="h-9 rounded-full"
                      >
                        <a href={url} target="_blank" rel="noopener noreferrer">
                          <SocialLinkIcon url={url} className="size-8 rounded-md" />
                        </a>
                      </Button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex items-center gap-2">
                <AnimatePresence>
                  {isEditing && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: "auto", opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="flex items-center gap-2">
                        <SocialLinksPopover links={socialLinks} onChange={setSocialLinks} />
                        <span className="h-6 w-px shrink-0 bg-border" aria-hidden />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <ProfileActions
                  user={profile}
                  isEditing={isEditing}
                  isSaving={isSaving}
                  form={form}
                  isMyProfile={isMyProfile}
                  handleCancelEdit={handleCancelEdit}
                  handleStartEdit={handleStartEdit}
                  handleSubmitUpdate={handleSubmitUpdate}
                />
              </div>
            </div>
          </div>
        </div>

        <ProfileStats profile={profile} />
      </div>
    </header>
  );
};
