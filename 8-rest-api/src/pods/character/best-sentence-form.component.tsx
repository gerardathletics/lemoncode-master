import * as React from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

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
      <Stack spacing={2} sx={{ mt: 3, maxWidth: 480 }}>
        <TextField
          id="best-sentence"
          label="Mejor frase"
          value={sentence}
          disabled={saveStatus === 'saving'}
          onChange={(event) => {
            setSentence(event.target.value);
            setSaveStatus('idle');
          }}
          multiline
          minRows={3}
          fullWidth
        />

        <Button
          type="submit"
          variant="contained"
          disabled={saveStatus === 'saving'}
          sx={{ alignSelf: 'flex-start' }}
        >
          {saveStatus === 'saving' ? 'Guardando…' : 'Guardar frase'}
        </Button>

        {saveStatus === 'saved' && (
          <Alert severity="success" role="status">
            Frase guardada.
          </Alert>
        )}
        {saveStatus === 'error' && (
          <Alert severity="error">No se ha podido guardar la frase.</Alert>
        )}
      </Stack>
    </form>
  );
};
