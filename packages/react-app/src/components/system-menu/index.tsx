import { CaretDownFilled, LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { Avatar, Button, Dropdown, Space } from 'antd'

import { useAuth } from '@/hooks/use-auth.ts'

export default function SystemMenu() {
	const { userInfo, logout, goAuthorize } = useAuth()

	return userInfo ? (
		<Dropdown
			menu={{
				items: [
					{
						key: 'logout',
						icon: <LogoutOutlined />,
						label: '退出登录',
						onClick: logout,
					},
				],
			}}
			placement="bottomRight"
			arrow
		>
			<Space size={[6, 6]}>
				<Avatar
					size={28}
					icon={<UserOutlined />}
					style={{ backgroundColor: '#4B5BF5', fontSize: 14 }}
				/>
				<span className={'text-sm cursor-default'}>{userInfo.user.name || userInfo.user.id}</span>
				<CaretDownFilled
					size={12}
					style={{ color: '#798495', fontSize: 12 }}
				/>
			</Space>
		</Dropdown>
	) : (
		<Button
			type="primary"
			shape="round"
			icon={<UserOutlined />}
			onClick={goAuthorize}
		>
			去登录
		</Button>
	)
}
