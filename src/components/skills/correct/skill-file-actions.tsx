"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

import { CopiedIcon, CopyIcon, DownloadIcon } from "./icons";
export function SkillFileActions({
  content,
  path,
}: {
  content: string;
  path: string;
}) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  React.useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
      toast.success("Skill copied", { description: path });
    } catch {
      toast.error("Could not reach the clipboard", { description: path });
    }
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([content], { type: "text/markdown;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "SKILL.md";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("SKILL.md downloaded", { description: `Save it to ${path}` });
  }

  return (
    <ButtonGroup>
      <Button onClick={copy} variant="outline">
        {copied ? <CopiedIcon /> : <CopyIcon />}
        Copy skill
      </Button>
      <Button onClick={download} variant="outline">
        <DownloadIcon />
        Download
      </Button>
    </ButtonGroup>
  );
}
