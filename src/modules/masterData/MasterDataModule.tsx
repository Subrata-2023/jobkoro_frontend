import React from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { DataTable } from '../../components/ui/DataTable';
import type { Column } from '../../components/ui/DataTable';
import { Badge } from '../../components/ui/Badge';
import type { MasterDataItem } from '../../types';
import { Edit2, Trash2, Tag, Layers, MapPin, GraduationCap, Briefcase, Award } from 'lucide-react';

export const MasterDataModule: React.FC = () => {
  const { navigation, setSelectedModalItem, setModalType } = useApp();
  const { categories, subcategories, skills } = useData();
  const sub = navigation.activeSubModule;

  // Additional mock items for types, industries, locations, education, experience
  const mockJobTypes: MasterDataItem[] = [
    { id: 'JT-1', name: 'Full-Time Employment', code: 'FT', count: 540, status: 'Active' },
    { id: 'JT-2', name: 'Part-Time Position', code: 'PT', count: 120, status: 'Active' },
    { id: 'JT-3', name: 'Remote Work', code: 'WFH', count: 180, status: 'Active' },
    { id: 'JT-4', name: 'Contract / Freelance', code: 'FL', count: 95, status: 'Active' },
    { id: 'JT-5', name: 'Student Internship', code: 'INT', count: 42, status: 'Active' },
  ];

  const mockIndustries: MasterDataItem[] = [
    { id: 'IND-1', name: 'Information Technology & Software', count: 280, status: 'Active' },
    { id: 'IND-2', name: 'Healthcare & Pharma', count: 150, status: 'Active' },
    { id: 'IND-3', name: 'Agriculture & Food Processing', count: 90, status: 'Active' },
    { id: 'IND-4', name: 'Banking, Financial Services & Insurance', count: 210, status: 'Active' },
    { id: 'IND-5', name: 'Education & EdTech', count: 115, status: 'Active' },
  ];

  const mockLocations: MasterDataItem[] = [
    { id: 'LOC-1', name: 'Kolkata Metropolitan Area', parent: 'West Bengal', count: 480, status: 'Active' },
    { id: 'LOC-2', name: 'Siliguri & North Bengal', parent: 'West Bengal', count: 120, status: 'Active' },
    { id: 'LOC-3', name: 'Durgapur & Asansol Hub', parent: 'West Bengal', count: 160, status: 'Active' },
    { id: 'LOC-4', name: 'Howrah & Hooghly', parent: 'West Bengal', count: 95, status: 'Active' },
  ];

  const mockEducation: MasterDataItem[] = [
    { id: 'EDU-1', name: 'Class 10th / 12th Pass', code: 'SEC', status: 'Active' },
    { id: 'EDU-2', name: 'ITI / Diploma Certificate', code: 'DIP', status: 'Active' },
    { id: 'EDU-3', name: "Bachelor's Degree (B.E / B.Tech / B.Sc / B.Com)", code: 'UG', status: 'Active' },
    { id: 'EDU-4', name: "Master's Degree (M.Tech / MBA / M.Sc)", code: 'PG', status: 'Active' },
  ];

  const mockExperience: MasterDataItem[] = [
    { id: 'EXP-1', name: 'Fresher (0 Years)', code: 'ENTRY', status: 'Active' },
    { id: 'EXP-2', name: '1 - 3 Years', code: 'MID_1', status: 'Active' },
    { id: 'EXP-3', name: '3 - 5 Years', code: 'MID_2', status: 'Active' },
    { id: 'EXP-4', name: '5 - 8 Years', code: 'SENIOR', status: 'Active' },
  ];

  const getData = () => {
    switch (sub) {
      case 'master_subcategories':
        return { title: 'Job Subcategories Taxonomy', data: subcategories, icon: <Layers className="w-5 h-5 text-indigo-400" /> };
      case 'master_skills':
        return { title: 'Skills Database', data: skills, icon: <Tag className="w-5 h-5 text-cyan-400" /> };
      case 'master_types':
        return { title: 'Job Employment Types', data: mockJobTypes, icon: <Briefcase className="w-5 h-5 text-emerald-400" /> };
      case 'master_industries':
        return { title: 'Industry Sectors', data: mockIndustries, icon: <Award className="w-5 h-5 text-amber-400" /> };
      case 'master_locations':
        return { title: 'Locations & Cities Tree', data: mockLocations, icon: <MapPin className="w-5 h-5 text-rose-400" /> };
      case 'master_education':
        return { title: 'Education Levels & Degrees', data: mockEducation, icon: <GraduationCap className="w-5 h-5 text-purple-400" /> };
      case 'master_experience':
        return { title: 'Experience Range Brackets', data: mockExperience, icon: <Award className="w-5 h-5 text-teal-400" /> };
      default:
        return { title: 'Job Categories Taxonomy', data: categories, icon: <Layers className="w-5 h-5 text-indigo-400" /> };
    }
  };

  const current = getData();

  const columns: Column<MasterDataItem>[] = [
    {
      header: 'Name / Title',
      cell: (row) => (
        <div className="flex items-center gap-2">
          {current.icon}
          <span className="font-bold text-slate-100">{row.name}</span>
        </div>
      ),
    },
    {
      header: 'Code / Tag',
      cell: (row) => (
        <code className="text-xs text-indigo-300 font-mono bg-slate-950 px-2 py-0.5 rounded-md border border-slate-800">
          {row.code || row.parent || row.category || 'N/A'}
        </code>
      ),
    },
    {
      header: 'Associated Postings',
      cell: (row) => (
        <span className="font-semibold text-slate-300">
          {row.count ? `${row.count} Jobs` : 'Active'}
        </span>
      ),
    },
    {
      header: 'Status',
      cell: (row) => (
        <Badge variant={row.status === 'Active' ? 'emerald' : 'slate'}>{row.status}</Badge>
      ),
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('edit_master');
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            title="Edit Item"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setSelectedModalItem(row);
              setModalType('delete_master');
            }}
            className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
            title="Delete Item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      title={current.title}
      subtitle="Configure system-wide dropdown options and taxonomies"
      columns={columns}
      data={current.data}
      onAddClick={() => setModalType('add_master')}
      addLabel="Add Master Data Item"
      searchPlaceholder="Filter items..."
    />
  );
};
