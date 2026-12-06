// One clickable row in the Video Chooser list.
// Primary action opens the preview; secondary action links to the metadata page.
import { Button, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import MovieIcon from '@mui/icons-material/Movie';
import { Link } from 'react-router-dom';

/**
 * Renders a single video entry with a preview click and a Metadata link.
 *
 * @param {{ filename: string, onClick: (filename: string) => void }} props
 */
export function VideoListItem({ filename, onClick }) {
  function handleClick() {
    onClick(filename);
  }

  return (
    <ListItem
      secondaryAction={
        <Button
          component={Link}
          to={`/metadata/${encodeURIComponent(filename)}`}
          size="small"
        >
          Metadata
        </Button>
      }
      disablePadding
    >
      {/* pr leaves room for the Metadata button, so a long filename never runs under it on a phone.
          overflowWrap lets a long name without spaces wrap instead of pushing the row wider. */}
      <ListItemButton onClick={handleClick} divider sx={{ pr: 14 }}>
        <ListItemIcon>
          <MovieIcon color="primary" />
        </ListItemIcon>
        <ListItemText primary={filename} sx={{ overflowWrap: 'anywhere' }} />
      </ListItemButton>
    </ListItem>
  );
}
