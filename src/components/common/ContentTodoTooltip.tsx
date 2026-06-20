"use client";

import { useState } from "react";

interface Props {
  content: string;
  positionClasses?: string;
}

export default function ContentTodoTooltip({
  content,
  positionClasses = "top-4 right-4 md:top-8 md:right-8"
}: Props) {
  // Tooltip and button removed per request – component now renders nothing.
  return null;
}
