'use client';

import SeatingAdministration from '@/components/pages/SeatingAdministration';
import DndProviderWrapper from '@/components/wrappers/DndProviderWrapper';

export default function SeatingAdminPage() {
  return <DndProviderWrapper>
            <SeatingAdministration/>
        </DndProviderWrapper> 

}