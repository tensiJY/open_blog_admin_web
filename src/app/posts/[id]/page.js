import PageTitle from '@/components/Ui/Common/PageTitle';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import PostDetail from './PostDetail';

export default function Page({ params }) {
    //console.log(params);

    return (
        <Grid container spacing={1}>
            <PageTitle name={'Post 상세'} />
            <PostDetail id={params.id} />
        </Grid>
    );
}
