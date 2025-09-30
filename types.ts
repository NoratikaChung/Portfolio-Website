
export interface Project {
  id: number;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'gif';
  projectUrl: string;
  tags: string[];
}
