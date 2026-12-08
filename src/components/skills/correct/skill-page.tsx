"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { installCommand } from "@/lib/design-system/registry-items";
import {
  EXAMPLE_PROMPT,
  FILE_TREE,
  MANUAL_PATH,
  REGISTRY_ITEM,
  SKILL_MD,
  SKILL_SOURCE,
  STEPS,
} from "@/lib/skills/correct-data";

import { CopiedIcon, CopyIcon } from "./icons";
import { LadderChart } from "./ladder-chart";
import { LoopDiagram } from "./loop-diagram";
import { SkillFileActions } from "./skill-file-actions";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error: unknown) {
      toast.error("Could not reach the clipboard", {
        description: String(error),
      });
    }
  }

  return (
    <Button aria-label={label} onClick={copy} size="icon-sm" variant="ghost">
      {copied ? <CopiedIcon /> : <CopyIcon />}
    </Button>
  );
}

function CodeBlock({ text, label }: { text: string; label?: string }) {
  return (
    <div className="flex items-start justify-between gap-2 rounded-lg bg-muted py-2 ps-4 pe-2">
      <pre className="overflow-x-auto py-1 font-mono text-xs whitespace-pre-wrap text-foreground">
        {text}
      </pre>
      {label ? <CopyButton label={label} text={text} /> : null}
    </div>
  );
}

function Explainer() {
  const [step, setStep] = useState<string>(STEPS[0].id);
  const current = STEPS.find((each) => each.id === step) ?? STEPS[0];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>How to install</CardTitle>
            <CardDescription>
              Run this command in your project folder.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <CodeBlock
              label="Copy install command"
              text={installCommand(REGISTRY_ITEM)}
            />
            <p className="text-sm text-muted-foreground">
              You can also download SKILL.md and save it in this folder.
            </p>
            <CodeBlock text={FILE_TREE} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How to use</CardTitle>
            <CardDescription>
              Type /correct in Claude Code and press Enter.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <CodeBlock label="Copy command" text="/correct" />
            <p className="text-sm text-muted-foreground">
              To focus on one mistake, tell Claude what keeps going wrong.
            </p>
            <CodeBlock label="Copy example" text={EXAMPLE_PROMPT} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What it does</CardTitle>
          <CardDescription>
            Select a step to see how /correct finds a repeat mistake and keeps
            it from happening again.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <LoopDiagram active={step} onSelect={setStep} />
          <div className="flex flex-col gap-1 rounded-lg bg-muted px-4 py-3">
            <p className="text-sm font-medium">{current.title}</p>
            <p className="text-sm text-muted-foreground">{current.body}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Which fix to try first</CardTitle>
          <CardDescription>
            Start at the top and use the first option that works.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LadderChart />
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground">
        Run /correct on its own to look for any repeat mistake. Review its
        changes before accepting them into your project.
      </p>
    </div>
  );
}

export function SkillPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-8 pt-8 pb-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold">Correct</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            If you keep correcting the same mistake when AI writes code, run
            /correct in Claude Code. It finds repeat mistakes and changes your
            project to stop them.
          </p>
        </div>
        <SkillFileActions content={SKILL_MD} path={MANUAL_PATH} />
      </header>

      <Tabs defaultValue="explainer">
        <TabsList>
          <TabsTrigger value="explainer">How it works</TabsTrigger>
          <TabsTrigger value="source">SKILL.md</TabsTrigger>
        </TabsList>
        <TabsContent className="pt-4" value="explainer">
          <Explainer />
        </TabsContent>
        <TabsContent className="pt-4" value="source">
          <Card>
            <CardHeader>
              <CardTitle className="font-mono">{MANUAL_PATH}</CardTitle>
              <CardDescription>
                From {SKILL_SOURCE.repo}, {SKILL_SOURCE.path}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CodeBlock label="Copy SKILL.md" text={SKILL_MD} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
