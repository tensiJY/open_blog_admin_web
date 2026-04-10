import PageTitle from '@/components/Ui/Common/PageTitle';

import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import PostPageButton from './PostPageButton';
import PostPages from './PostPages';

export default function Page() {
    return (
        <Grid container spacing={1}>
            <PageTitle name={'Post 목록'} children={<PostPageButton />} />
            <PostPages />
        </Grid>
    );
}
