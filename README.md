# Project-Name

This project is a Next.js application.

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (version 18.x or later recommended) installed at `C:\Program Files\nodejs`.

### Installation and Running the Application

A new PowerShell script `install.ps1` has been created to streamline the setup process on Windows. This script will:
1.  Check if Node.js is installed.
2.  Install the required `npm` dependencies.
3.  Start the development server.

To run the script:
1.  Open PowerShell.
2.  Navigate to the root directory of the project.
3.  Run the following command:
    ```powershell
    .\install.ps1
    ```

If you encounter an execution policy error, you may need to change the execution policy for your user session. You can do this by running the following command in PowerShell:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
```
Then try running `.\install.ps1` again.

The application will be available at [http://localhost:3000](http://localhost:3000).