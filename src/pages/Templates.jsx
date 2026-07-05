import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TEMPLATES } from '../data/templates.js';
import { useProjects } from '../context/ProjectsContext.jsx';
import TemplateCard from '../components/TemplateCard.jsx';
import ExportModal from '../components/ExportModal.jsx';
import { generateCode } from '../utils/codeGenerator.js';

export default function Templates() {
  const { createProjectFromTemplate } = useProjects();
  const navigate = useNavigate();
  const [codeToShow, setCodeToShow] = useState(null);

  function handleUse(template) {
    const id = createProjectFromTemplate(template);
    navigate(`/workspace/${id}`);
  }

  function handleViewCode(template) {
    const elementsWithIds = template.elements.map((el, i) => ({ ...el, id: `${template.id}-${i}`, imageSeed: `${template.id}-${i}` }));
    setCodeToShow(generateCode(elementsWithIds, template.name));
  }

  return (
    <div className="page-shell" style={{ paddingTop: 40, paddingBottom: 80 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, marginBottom: 6 }}>Templates</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Made by other builders. Use one as a starting point, or just grab the code.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {TEMPLATES.map((template) => (
          <TemplateCard key={template.id} template={template} onUse={handleUse} onViewCode={handleViewCode} />
        ))}
      </div>

      {codeToShow && <ExportModal code={codeToShow} onClose={() => setCodeToShow(null)} />}
    </div>
  );
}
