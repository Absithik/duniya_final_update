import { ProjectDetailPage } from "@/components/section/ProjectDetail";

export const metadata = {
  title: 'Course Details | Knowledge Duniya',
  description: 'Detailed insight into our specialized Hindi course levels, schedules, and learning outcomes.',
};

export default async function ProjectRoute({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <ProjectDetailPage id={resolvedParams.id} />;
}
