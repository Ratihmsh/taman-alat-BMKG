export default function ApplicationLogo({ className = '', ...props }) {
    return (
        <img
            src="/images/logo-bmkg.png"
            alt="Logo BMKG"
            className={`object-contain ${className}`}
            {...props}
        />
    );
}
