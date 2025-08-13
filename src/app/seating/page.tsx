'use client';

import DndProviderWrapper from '@/components/wrappers/DndProviderWrapper';
import SeatingPlan from '../../components/pages/SeatingPlan';

export default function SeatingPage() {
  return <DndProviderWrapper>
            <SeatingPlan/>
          </DndProviderWrapper>
}