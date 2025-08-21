export interface StartupInfoType {
    id: number,
    date: string,
    views: number,
    username: string,
    title: string,
    userImage: string,
    details: string,
    pitch: string,
    category: string,
    startupImage: string
}

export interface UserType {
    id: number,
    name: string,
    username: string,
    desc: string,
    startups: StartupInfoType[]
}