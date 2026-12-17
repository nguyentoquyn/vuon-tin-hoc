export const shelfKey="vt-sgk-position-v1";
export const isBookPosition=(value:string)=>/^#lop=(?:[3-9]|1[0-2])&sach=[a-z0-9-]+&chuong=\d+&bai=\d+[ab]?$/i.test(value);
