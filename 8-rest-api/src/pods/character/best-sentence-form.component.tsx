import * as React from 'react';

interface Props {
  initialSentence: string;
  onSave: (sentence: string) => Promise<void>;
}

export const BestSentenceForm = ({ initialSentence, onSave }: Props) => {
  const [sentence, setSentence] = React.useState(initialSentence);
  const [saveStatus, setSaveStatus] = React.useState<
    'idle' | 'saving' | 'saved' | 'error'
  >('idle');

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaveStatus('saving');

    try {
      await onSave(sentence);
      setSaveStatus('saved');
    } catch {
      setSaveStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Mejor frase
        <textarea
          value={sentence}
          disabled={saveStatus === 'saving'}
          onChange={(event) => {
            setSentence(event.target.value);
            setSaveStatus('idle');
          }}
        />
      </label>

      <button type="submit" disabled={saveStatus === 'saving'}>
        {saveStatus === 'saving' ? 'Guardando…' : 'Guardar frase'}
      </button>

      {saveStatus === 'saved' && <p role="status">Frase guardada.</p>}
      {saveStatus === 'error' && (
        <p role="alert">No se ha podido guardar la frase.</p>
      )}
    </form>
  );
};
