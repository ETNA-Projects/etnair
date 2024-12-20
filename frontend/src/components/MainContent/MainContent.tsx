import styles from "./MainContent.module.css";

export default function MainContent({ children }: { children: React.ReactNode }) {
    return <main className={styles.main}>{children}</main>;
}