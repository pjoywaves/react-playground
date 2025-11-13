import { useNavigate } from 'react-router-dom';
import { Container, Box, Card, CardContent, TextField, Button } from '@mui/material';

function Login() {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/dashboard');
    };
    return (
        <Container maxWidth="sm" className="w-full">
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                <Card sx={{ width: '100%' }}>
                    <CardContent sx={{ p: 4 }}>
                        <TextField fullWidth label="이메일" margin="normal" />

                        <TextField fullWidth label="비밀번호" type="password" margin="normal" />

                        <Button fullWidth variant="contained" size="large" sx={{ mt: 3 }}
                                onClick={handleLogin}>
                            로그인
                        </Button>
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
}

export default Login;
