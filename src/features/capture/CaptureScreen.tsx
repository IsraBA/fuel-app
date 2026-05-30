import { Alert } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/shared/ui';
import { useI18n } from '@/shared/i18n';
import { useConfirmForm } from './hooks/useConfirmForm';
import { useCaptureFlow } from './hooks/useCaptureFlow';
import { CollectStep } from './components/CollectStep';
import { AnalyzingStep } from './components/AnalyzingStep';
import { ConfirmStep } from './components/ConfirmStep';

/** Capture flow: collect two photos → AI extracts → confirm/edit → save. */
export function CaptureScreen() {
  const { t } = useI18n();
  const form = useConfirmForm();
  const flow = useCaptureFlow(form);

  const onSave = async () => {
    const draft = form.build();
    if (!draft) {
      Alert.alert(t('capture.missingField'));
      return;
    }
    await flow.save(draft, () => router.back());
  };

  return (
    <Screen>
      {flow.phase === 'collect' ? (
        <CollectStep onPhotos={flow.analyze} onManual={flow.manual} />
      ) : null}
      {flow.phase === 'analyzing' ? <AnalyzingStep /> : null}
      {flow.phase === 'confirm' ? (
        <ConfirmStep
          fields={form.fields}
          setField={form.setField}
          onSave={onSave}
          saving={flow.saving}
        />
      ) : null}
    </Screen>
  );
}
