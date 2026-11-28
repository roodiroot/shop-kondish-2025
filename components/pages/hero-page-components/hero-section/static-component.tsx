"use client";

import useFeedBack from "@/hooks/use-feedback";
import Image from "next/image";

const StaticComponent = () => {
  const { open } = useFeedBack();
  return (
    <div
      onClick={open}
      className="relative shadow-sm cursor-pointer overflow-hidden w-full aspect-[1402/637] bg-gray-100 md:rounded-xl"
    >
      <Image
        width={1402}
        height={637}
        priority
        src={"/images/main.jpg"}
        alt={"command_kondish"}
        className="w-full h-full object-cover z-0"
      />
    </div>
  );
};

export default StaticComponent;
