import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Button } from '@mui/material';

function Dashboard() {
    const navigate = useNavigate();
    const [selectedMenu, setSelectedMenu] = useState('사용자 관리');

    const handleButton = () => {
        navigate('/login');
    };

    const handleMenuClick = (title: string) => {
        setSelectedMenu(title);
    };

    const menuItems = [
        { id: 1, title: '사용자 관리', color: 'primary' },
        { id: 2, title: '통계 보기', color: 'secondary' },
        { id: 3, title: '설정', color: 'success' },
        { id: 4, title: '리포트', color: 'info' },
    ];

    return (
        <Container maxWidth="xl">
            <Box sx={{ py: 4 }}>
                <h1 className="mb-6 text-3xl font-bold">대시보드</h1>

                <div className="flex gap-6">
                    {/* 왼쪽 메뉴 */}
                    <div className="w-80">
                        <div className="flex flex-col gap-4">
                            {menuItems.map((item, index) => (
                                <Button

                                    variant="outlined"
                                    size="large"
                                    key={index}
                                    onClick={() => handleMenuClick(item.title)}
                                >
                                    {item.title}
                                </Button>
                            ))}
                        </div>
                        <div style={{ borderTop: '1px solid #f0f0f0', margin: '30px 0' }}></div>
                        <Button fullWidth variant="text" size="large" onClick={handleButton}>
                            로그아웃
                        </Button>
                    </div>

                    {/* 오른쪽 컨텐츠 */}
                    <div className="flex-1 rounded-lg border border-gray-300 p-6">
                        {selectedMenu ? (
                            <div>
                                <h2 className="text-2xl font-bold">{selectedMenu}</h2>
                            </div>
                        ) : (
                            <p className="text-gray-400">메뉴를 선택해주세요</p>
                        )}
                    </div>
                </div>
            </Box>
        </Container>
    );
}

export default Dashboard;
