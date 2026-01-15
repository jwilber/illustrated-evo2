import React from 'react';
import './LinksTable.css';

const LinksTable = () => {
  const links = [
    {
      id: 'nvidia-bionemo',
      label: 'NVIDIA BioNeMo Code',
      url: 'https://github.com/NVIDIA/bionemo-framework',
    },
    {
      id: 'nvidia-nim',
      label: 'NVIDIA NIM',
      url: 'https://build.nvidia.com/arc/evo2-40b',
    },
    {
      id: 'arc-code',
      label: 'Evo 2 ArcInstitute Code',
      url: 'https://github.com/arcinstitute/evo2',
    },
    {
      id: 'huggingface',
      label: 'HuggingFace Weights',
      url: 'https://huggingface.co/arcinstitute/evo2_40b',
    },
    {
      id: 'mech-interp',
      label: 'Mechanistic Interpretability Visualizer',
      url: 'https://arcinstitute.org/tools/evo/evo-mech-interp',
    },
  ];

  return (
    <div className="links-table-container">
      <table>
        <thead>
          <tr></tr>
        </thead>
        <tbody>
          {links.map(link => (
            <tr key={link.id}>
              <td>{link.label}</td>
              <td>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  Resource Link
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LinksTable;
