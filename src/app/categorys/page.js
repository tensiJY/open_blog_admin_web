import { Grid } from '@mui/material';
import PageTitle from '@/components/Ui/Common/PageTitle';
import CategorysPage from './CategorysPage';

export default function Page() {
    return (
        <Grid container spacing={1}>
            <PageTitle name={'카테고리'} />
            <CategorysPage />
        </Grid>
    );
}
