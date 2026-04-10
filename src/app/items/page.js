import { Grid } from '@mui/material';
import PageTitle from '@/components/Ui/Common/PageTitle';
import ItmesPage from './ItemsPage';

export default function Page() {
    return (
        <Grid container spacing={1}>
            <PageTitle name={'서브 카테고리'} />
            <ItmesPage />
        </Grid>
    );
}
