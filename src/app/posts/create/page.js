import PageTitle from '@/components/Ui/Common/PageTitle';
import Grid from '@mui/material/Grid';
import PostCreatePage from './PostCreatePage';

export default function Page() {
    return (
        <Grid container spacing={1}>
            <PageTitle name={'Post 등록'} />
            <PostCreatePage />
        </Grid>
    );
}
