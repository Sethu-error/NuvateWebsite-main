import * as Icons from "lucide-react";

export const getIcon = (name: string) => {
  return (Icons as any)[name] || Icons.Circle;
};
