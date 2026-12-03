export interface Bio {
    name: string;
    avatar: string;
    shortBio?: string;
    institution?: string;
}

export interface Project {
  title: string;
  description?: string;
  tags?: string[];
  external_url?: string;
  image?: string;
  published?: boolean;
  external_url?: string;
}