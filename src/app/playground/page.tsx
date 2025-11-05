'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { createAiWorkflow, CreateAiWorkflowInput } from '@/ai/flows/ai-created-workflows';
import { generateContent, ContentStudioInput } from '@/ai/flows/content-studio-ai-generation';
import { voiceTextInteraction, VoiceTextInteractionInput } from '@/ai/flows/voice-text-interaction';
import { Loader2 } from 'lucide-react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function PlaygroundPage() {
  const { toast } = useToast();
  const [workflowInput, setWorkflowInput] = useState<CreateAiWorkflowInput>({ workflowDescription: '' });
  const [workflowOutput, setWorkflowOutput] = useState<any>(null);
  const [workflowLoading, setWorkflowLoading] = useState(false);

  const [contentInput, setContentInput] = useState<ContentStudioInput>({ channel: '', topic: '', style: '', keywords: '' });
  const [contentOutput, setContentOutput] = useState<any>(null);
  const [contentLoading, setContentLoading] = useState(false);

  const [interactionInput, setInteractionInput] = useState<VoiceTextInteractionInput>({ textInput: '' });
  const [interactionOutput, setInteractionOutput] = useState<any>(null);
  const [interactionLoading, setInteractionLoading] = useState(false);
  const [audioPlayer, setAudioPlayer] = useState<HTMLAudioElement | null>(null);

  const handleCreateWorkflow = async () => {
    setWorkflowLoading(true);
    setWorkflowOutput(null);
    try {
      const result = await createAiWorkflow(workflowInput);
      setWorkflowOutput(result);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to create AI workflow.' });
    } finally {
      setWorkflowLoading(false);
    }
  };

  const handleGenerateContent = async () => {
    setContentLoading(true);
    setContentOutput(null);
    try {
      const result = await generateContent(contentInput);
      setContentOutput(result);
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to generate content.' });
    } finally {
      setContentLoading(false);
    }
  };

  const handleInteraction = async () => {
    setInteractionLoading(true);
    setInteractionOutput(null);
    if (audioPlayer) {
      audioPlayer.pause();
      setAudioPlayer(null);
    }
    try {
      const result = await voiceTextInteraction(interactionInput);
      setInteractionOutput(result);
      if (result.responseAudio) {
        const audio = new Audio(result.responseAudio);
        setAudioPlayer(audio);
        audio.play();
      }
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to process interaction.' });
    } finally {
      setInteractionLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">AI Playground</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* AI Workflow Creator */}
          <Card className="bg-card/50">
            <CardHeader>
              <CardTitle>AI Workflow Creator</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="workflow-desc">Workflow Description</Label>
                <Textarea
                  id="workflow-desc"
                  placeholder="e.g., A workflow to summarize articles from a URL."
                  value={workflowInput.workflowDescription}
                  onChange={(e) => setWorkflowInput({ workflowDescription: e.target.value })}
                />
              </div>
              <Button onClick={handleCreateWorkflow} disabled={workflowLoading}>
                {workflowLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Workflow
              </Button>
              {workflowOutput && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h3 className="font-bold">Explanation:</h3>
                  <p className="text-sm text-muted-foreground">{workflowOutput.explanation}</p>
                  <h3 className="font-bold mt-2">Definition:</h3>
                  <pre className="text-xs bg-background p-2 rounded-md overflow-x-auto">
                    <code>{workflowOutput.workflowDefinition}</code>
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Content Studio */}
          <Card className="bg-card/50">
            <CardHeader>
              <CardTitle>Content Studio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="content-channel">Channel</Label>
                <Input id="content-channel" placeholder="e.g., Blog, Social Media" value={contentInput.channel} onChange={(e) => setContentInput({ ...contentInput, channel: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content-topic">Topic</Label>
                <Input id="content-topic" placeholder="e.g., AI in Healthcare" value={contentInput.topic} onChange={(e) => setContentInput({ ...contentInput, topic: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content-style">Style</Label>
                <Input id="content-style" placeholder="e.g., Professional, Casual" value={contentInput.style} onChange={(e) => setContentInput({ ...contentInput, style: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content-keywords">Keywords</Label>
                <Input id="content-keywords" placeholder="e.g., machine learning, diagnostics" value={contentInput.keywords} onChange={(e) => setContentInput({ ...contentInput, keywords: e.target.value })} />
              </div>
              <Button onClick={handleGenerateContent} disabled={contentLoading}>
                {contentLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Content
              </Button>
              {contentOutput && (
                <div className="mt-4 p-4 bg-muted rounded-lg space-y-4">
                  <div>
                    <h3 className="font-bold">Copy Suggestions:</h3>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground">
                      {contentOutput.copySuggestions.map((s: string, i: number) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold">Design Suggestions:</h3>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground">
                      {contentOutput.designSuggestions.map((s: string, i: number) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold">Strategy Suggestions:</h3>
                    <ul className="list-disc pl-5 text-sm text-muted-foreground">
                      {contentOutput.strategySuggestions.map((s: string, i: number) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          {/* Voice/Text Interaction */}
          <Card className="bg-card/50">
            <CardHeader>
              <CardTitle>Voice & Text Interaction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="interaction-text">Text Input</Label>
                <Input
                  id="interaction-text"
                  placeholder="Ask Stark AI anything..."
                  value={interactionInput.textInput}
                  onChange={(e) => setInteractionInput({ textInput: e.target.value })}
                />
              </div>
              <Button onClick={handleInteraction} disabled={interactionLoading}>
                {interactionLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Send
              </Button>
              {interactionOutput && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h3 className="font-bold">Stark AI:</h3>
                  <p className="text-sm text-muted-foreground">{interactionOutput.responseText}</p>
                </div>
              )}
            </CardContent>
          </Card>

        </div>
      </main>
      <Footer />
    </div>
  );
}
