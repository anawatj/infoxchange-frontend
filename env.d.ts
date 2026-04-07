declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_API_URL: string;
      // เพิ่มตัวแปรอื่นๆ ที่นี่
    }
  }
}

export {};
