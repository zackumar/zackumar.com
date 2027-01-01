export default function Footer({
  className,
  ...props
}: {
  className?: string;
}) {
  return (
    <footer className={className} {...props}>
      <div className="flex flex-col justify-between space-y-1 pt-5 text-center text-xs text-gray-500 dark:text-gray-400 sm:space-y-0 md:flex-row lg:text-left ">
        <p>
          Made with ❤️ by Zack Umar with{' '}
          <a href="https://reactrouter.com" className="hover:text-gray-600 dark:hover:text-gray-200">
            <u>
              <i>React Router</i>
            </u>
          </a>
        </p>
      </div>
    </footer>
  );
}
