"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Project = { id: number; title: string; techStack: string; createdAt: string };
type Message = { id: number; name: string; email: string; message: string; createdAt: string };

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  
  // Project Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [techStack, setTechStack] = useState("");
  const [demoLink, setDemoLink] = useState("");
  const [githubLink, setGithubLink] = useState("");

  const fetchData = async () => {
    const pRes = await fetch("/api/projects");
    const pData = await pRes.json();
    setProjects(pData);

    const mRes = await fetch("/api/messages");
    const mData = await mRes.json();
    setMessages(mData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/projects", {
      method: "POST",
      body: JSON.stringify({ title, description, imageUrl, techStack, demoLink, githubLink }),
    });
    fetchData();
    setTitle(""); setDescription(""); setImageUrl(""); setTechStack(""); setDemoLink(""); setGithubLink("");
  };

  const handleDeleteProject = async (id: number) => {
    await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    fetchData();
  };

  const handleDeleteMessage = async (id: number) => {
    await fetch(`/api/messages?id=${id}`, { method: "DELETE" });
    fetchData();
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Overview</h1>
        <p className="text-neutral-400">Manage your portfolio projects and view contact messages.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="bg-neutral-900 border-neutral-800 text-neutral-100">
          <CardHeader>
            <CardTitle>Add New Project</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <Label>Title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} required className="bg-neutral-950 border-neutral-800" />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea value={description} onChange={(e) => setDescription(e.target.value)} required className="bg-neutral-950 border-neutral-800" />
              </div>
              <div>
                <Label>Image URL</Label>
                <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="bg-neutral-950 border-neutral-800" />
              </div>
              <div>
                <Label>Tech Stack (comma separated)</Label>
                <Input value={techStack} onChange={(e) => setTechStack(e.target.value)} required className="bg-neutral-950 border-neutral-800" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Demo Link</Label>
                  <Input value={demoLink} onChange={(e) => setDemoLink(e.target.value)} className="bg-neutral-950 border-neutral-800" />
                </div>
                <div>
                  <Label>GitHub Link</Label>
                  <Input value={githubLink} onChange={(e) => setGithubLink(e.target.value)} className="bg-neutral-950 border-neutral-800" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">Save Project</Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="bg-neutral-900 border-neutral-800 text-neutral-100 h-96 overflow-y-auto">
            <CardHeader>
              <CardTitle>Projects ({projects.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {projects.map((p) => (
                <div key={p.id} className="flex justify-between items-center p-4 bg-neutral-950 rounded-lg border border-neutral-800">
                  <div>
                    <h4 className="font-bold">{p.title}</h4>
                    <p className="text-xs text-neutral-500">{p.techStack}</p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteProject(p.id)}>Delete</Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 border-neutral-800 text-neutral-100 h-96 overflow-y-auto">
            <CardHeader>
              <CardTitle>Messages ({messages.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {messages.map((m) => (
                <div key={m.id} className="p-4 bg-neutral-950 rounded-lg border border-neutral-800">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold">{m.name}</h4>
                      <p className="text-xs text-indigo-400">{m.email}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => handleDeleteMessage(m.id)} className="border-neutral-700 text-neutral-400 hover:text-white">Delete</Button>
                  </div>
                  <p className="text-sm text-neutral-300 mt-2">{m.message}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
