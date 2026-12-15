import {
  Atom,
  BarChart3,
  Braces,
  ClipboardCheck,
  Code,
  Code2,
  Database,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  LayoutDashboard,
  LineChart,
  Palette,
  Plug,
  Sheet,
  Table2,
  Workflow,
} from 'lucide-react';

const ICON_MAP = {
  Atom,
  BarChart3,
  Braces,
  ClipboardCheck,
  Code,
  Code2,
  Database,
  FileCode2,
  FileSpreadsheet,
  GitBranch,
  LayoutDashboard,
  LineChart,
  Palette,
  Plug,
  Sheet,
  Table2,
  Workflow,
};

export function IconLookup({ name, size = 20, className = '' }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent size={size} className={className} aria-hidden="true" />;
}
