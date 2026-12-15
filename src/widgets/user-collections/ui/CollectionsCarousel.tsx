"use client";

import { Button } from "@/shared/ui";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CollectionFolder } from "@/entities";
import { SortableCollection } from "@/features";
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState, type RefObject } from "react";
import type { Swiper as SwiperType } from "swiper";
import { FreeMode, Navigation } from "swiper/modules";
import { sliderNavigationButton } from "@/shared/lib";
import { type Collection } from "@/shared/hooks";
import "swiper/css";
import "swiper/css/free-mode";

const SWIPER_BREAKPOINTS = {
  1024: {
    slidesPerGroup: 2,
  },
  1280: {
    slidesPerGroup: 2,
  },
};

const SLIDE_CLASS =
  "[.swiper:not(.swiper-initialized)_&]:mr-2.5 w-[calc((100%-3px)/1.3)]! w420:w-[calc((100%-10px)/2)]! min-[700px]:w-[calc((100%-20px)/3)]! min-[1024px]:w-[calc((100%-30px)/4)]! min-[1280px]:w-[calc((100%-40px)/5)]!";

interface Props {
  swiperRef: RefObject<SwiperType | null>;
  collections: Collection[];
  isMyProfile: boolean;
  userId: string;
  activeCollectionId: string;
  setActiveCollectionId: (collectionId: string) => void;
}

export const CollectionsCarousel = ({
  swiperRef,
  collections,
  isMyProfile,
  userId,
  activeCollectionId,
  setActiveCollectionId,
}: Props) => {
  const [isNavigationVisible, setIsNavigationVisible] = useState(false);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(true);

  const updateEdges = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    swiper.update();
    updateEdges(swiper);
  }, [collections, swiperRef]);

  return (
    <div
      onMouseEnter={() => setIsNavigationVisible(true)}
      onMouseLeave={() => setIsNavigationVisible(false)}
    >
      <Swiper
        modules={[Navigation, FreeMode]}
        freeMode={{ enabled: true, momentum: true }}
        watchOverflow
        slidesPerView="auto"
        spaceBetween={10}
        breakpoints={SWIPER_BREAKPOINTS}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateEdges(swiper);
        }}
        onSliderFirstMove={(swiper) => swiper.el.classList.add("is-grabbing")}
        onTouchEnd={(swiper) => swiper.el.classList.remove("is-grabbing")}
        onProgress={updateEdges}
        onResize={updateEdges}
        className="relative min-h-55 h-full"
      >
        {!isBeginning && (
          <Button
            onClick={() => swiperRef.current?.slidePrev()}
            variant="ghost"
            size="icon"
            className={`${sliderNavigationButton(isNavigationVisible, "left")} hidden lg:flex`}
          >
            <ChevronLeft className="size-5" />
          </Button>
        )}

        {collections.map((collection, index) => (
          <SwiperSlide key={collection.id} className={SLIDE_CLASS}>
            {isMyProfile ?
              <SortableCollection
                collection={collection}
                index={index}
                userId={userId}
                activeCollectionId={activeCollectionId}
                setActiveCollectionId={setActiveCollectionId}
              />
            : <CollectionFolder
                isMyProfile={isMyProfile}
                collection={collection}
                activeCollectionId={activeCollectionId}
                setActiveCollectionId={setActiveCollectionId}
              />
            }
          </SwiperSlide>
        ))}

        {!isEnd && (
          <Button
            onClick={() => swiperRef.current?.slideNext()}
            variant="ghost"
            size="icon"
            className={`${sliderNavigationButton(isNavigationVisible, "right")} hidden lg:flex`}
          >
            <ChevronRight className="size-5" />
          </Button>
        )}
      </Swiper>
    </div>
  );
};
