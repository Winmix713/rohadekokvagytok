import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertCircle, Sparkles } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

/**
 * PromptTab - AI Assistant interface for design generation
 * Features:
 * - AI model selector
 * - Template presets
 * - Custom prompt textarea
 * - Generate button with structure
 * Note: API integration is designed for FASE 2
 */
export const PromptTab: React.FC = React.memo(() => {
  const [model, setModel] = useState("gpt-4o");
  const [customPrompt, setCustomPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const templates = [
    {
      id: "minimal",
      label: "Minimal Design",
      description: "Clean, simple layout with basic styling",
    },
    {
      id: "modern",
      label: "Modern Style",
      description: "Contemporary design with gradients and effects",
    },
    {
      id: "vibrant",
      label: "Vibrant Colors",
      description: "Bold colors and dynamic styling",
    },
    {
      id: "professional",
      label: "Professional",
      description: "Business-ready, clean typography",
    },
  ];

  const handleTemplateClick = useCallback((templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      setCustomPrompt(
        `Design: ${template.label}\nDescription: ${template.description}`,
      );
    }
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!customPrompt.trim()) {
      alert("Please enter a prompt or select a template");
      return;
    }

    setIsGenerating(true);

    try {
      // Structure for future API integration
      const payload = {
        model,
        prompt: customPrompt,
        timestamp: new Date().toISOString(),
      };

      console.log("AI Generation payload (ready for FASE 2):", payload);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Show success message
      alert(
        "AI Generation ready!\n\nThis is FASE 1 structure.\nFASE 2 will integrate with OpenAI API via:\nPOST /api/ai-generate",
      );
    } finally {
      setIsGenerating(false);
    }
  }, [customPrompt, model]);

  return (
    <div className="space-y-4 pb-4">
      {/* Info Banner */}
      <Alert className="border-blue-500/20 bg-blue-500/5">
        <Sparkles className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-xs text-blue-400">
          AI-powered design generation. FASE 1: UI Structure. FASE 2: OpenAI
          Integration.
        </AlertDescription>
      </Alert>

      {/* Model Selector */}
      <div className="space-y-2">
        <label className="text-[9px] font-bold text-muted-foreground block">
          AI Model
        </label>
        <Select value={model} onValueChange={setModel}>
          <SelectTrigger className="h-8 text-xs bg-[#1e1e20]">
            <SelectValue placeholder="Select model..." />
          </SelectTrigger>
          <SelectContent className="bg-[#1a1a1c] border-white/10">
            <SelectItem value="gpt-4o" className="text-xs">
              GPT-4o (Recommended)
            </SelectItem>
            <SelectItem value="gpt-4-turbo" className="text-xs">
              GPT-4 Turbo
            </SelectItem>
            <SelectItem value="gpt-3.5-turbo" className="text-xs">
              GPT-3.5 Turbo
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Template Presets */}
      <div className="space-y-2">
        <label className="text-[9px] font-bold text-muted-foreground block">
          Templates
        </label>
        <div className="grid grid-cols-2 gap-2">
          {templates.map((template) => (
            <Button
              key={template.id}
              variant="outline"
              size="sm"
              onClick={() => handleTemplateClick(template.id)}
              className="h-auto py-2 px-2 text-left flex flex-col items-start gap-1 border-white/10 hover:bg-white/5"
            >
              <span className="text-[10px] font-semibold">{template.label}</span>
              <span className="text-[8px] text-muted-foreground">
                {template.description}
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Custom Prompt */}
      <div className="space-y-2">
        <label className="text-[9px] font-bold text-muted-foreground block">
          Custom Prompt
        </label>
        <Textarea
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="Describe the design you want to generate... e.g., 'A clean hero section with gradient background and bold heading'"
          className="min-h-[120px] text-xs bg-[#1e1e20] border-white/10 resize-none"
          aria-label="Custom AI prompt"
        />
        <div className="text-[8px] text-muted-foreground">
          {customPrompt.length} characters
        </div>
      </div>

      {/* Info Box */}
      <Alert className="border-yellow-500/20 bg-yellow-500/5">
        <AlertCircle className="h-4 w-4 text-yellow-600" />
        <AlertDescription className="text-[8px] text-yellow-600">
          Future endpoint: <code className="bg-black/30 px-1">POST /api/ai-generate</code>
        </AlertDescription>
      </Alert>

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        disabled={isGenerating || !customPrompt.trim()}
        className="w-full bg-primary hover:bg-primary/90 text-black font-semibold h-9"
      >
        {isGenerating ? (
          <>
            <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4 mr-2" />
            Generate Design
          </>
        )}
      </Button>

      {/* Notes */}
      <div className="bg-black/20 p-3 rounded-lg border border-white/5 space-y-2">
        <h4 className="text-[9px] font-bold text-muted-foreground">
          Implementation Notes
        </h4>
        <ul className="text-[8px] text-muted-foreground space-y-1">
          <li>• FASE 1: UI structure and templates</li>
          <li>• FASE 2: Backend endpoint at /api/ai-generate</li>
          <li>• FASE 2: OpenAI API integration</li>
          <li>• FASE 2: Real-time design application</li>
        </ul>
      </div>
    </div>
  );
});

PromptTab.displayName = "PromptTab";
