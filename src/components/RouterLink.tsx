import { LinkProps } from '@mui/material';
import Link from '@mui/material/Link';
import { Link as ReactRouterLink } from 'react-router';

interface RouterLinkProps extends LinkProps {
  to: string;
  replace?: boolean;
}

function RouterLink(props: RouterLinkProps) {
  return (
    <Link
      {...props}
      display="flex"
      component={ReactRouterLink as any}
      underline="none"
    />
  );
}

export default RouterLink;
