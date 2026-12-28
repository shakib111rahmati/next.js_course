"use client";

import { X } from "lucide-react";
import Link from "next/link";
import React from "react";

import ROUTES from "@/constants/routes";

import { Badge } from "../ui/badge";

interface Props {
  _id: string;
  name: string;
  questions?: number;
  showCount?: boolean;
  compact?: boolean;
  remove?: boolean;
  isButton?: boolean;
  handleRemove?: () => void;
}

const TagCard = ({
  _id,
  name,
  questions,
  showCount,
  compact,
  remove,
  isButton,
  handleRemove,
}: Props) => {
  const content = (
    <Badge className="subtle-medium background-light800_dark300 text-light400_light500 rounded-md border-none px-4 py-2 uppercase">
      {name}
      {showCount && questions !== undefined && (
        <span className="small-medium text-dark400_light700 ml-2">
          {questions}
        </span>
      )}
      {remove && (
        <button
          type="button"
          className="ml-2"
          aria-label={`Remove ${name}`}
          onClick={handleRemove}
        >
          <X className="size-3" />
        </button>
      )}
    </Badge>
  );

  if (isButton || remove) return content;

  return (
    <Link
      href={ROUTES.TAGS(_id)}
      className={compact ? "flex justify-between gap-2" : undefined}
    >
      {content}
    </Link>
  );
};

export default TagCard;
