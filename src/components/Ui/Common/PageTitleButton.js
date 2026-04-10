import { Button, Link } from '@mui/material';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';

const PageTitleButton = () => {
    return (
        <div className="flex flex-row">
            <Button variant="outlined" color="primary">
                목록
            </Button>

            <Button variant="outlined" color="info" className="ml-5">
                등록
            </Button>
        </div>
    );
};

export default PageTitleButton;
