export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    role: string;
    company: string;
    deleted_at?: string
}

export type meta = {
    current_page: number;
    from: number;
    last_page: number;
    links: [{ url: string; label: string; active: boolean }];
    path: string;
    per_page: number;
    to: number;
    total: number;
};

export type links = {
    next?: string;
    prev?: string;
    first?: string;
    last?: string;
};

export interface Report {
    id: number;
    user_id: User;
    content: {
        categories_movies: [category: Category, items: Movies[]];
        categories_series: [category: Category, items: Series[]];
    };
    created_at: string;
    updated_at: string;
}

export interface Movies {
    id: number;
    name: string;
    report_id: number;
    category_id: number;
    category: Category;
    created_at: string;
    updated_at: string;
}

export interface Series {
    id: number;
    series_name: string;
    season_number: number;
    episode_range: string;
    category: Category;
    category_id: number;
    created_at: string;
    updated_at: string;
    report_id: number;
}

export interface Category {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
    user_id: number;
}

export interface Reports {
    data: Report[];
    links: links;
    meta: meta;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>
> = T & {
    auth: {
        user: User;
    };
};
