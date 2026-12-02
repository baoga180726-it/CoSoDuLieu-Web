using CoSoDuLieu.Forms;

namespace CoSoDuLieu
{
    internal static class Program
    {
        /// <summary>
        ///  The main entry point for the application.
        /// </summary>
        [STAThread]
        static void Main()
        {
            ApplicationConfiguration.Initialize();

            while (true)
            {
                using var loginForm = new FrmLogin();
                if (loginForm.ShowDialog() != DialogResult.OK || loginForm.LoggedInSession == null)
                    break;

                using var mainForm = new FrmMain(loginForm.LoggedInSession);
                Application.Run(mainForm);

                if (!mainForm.WantsRelogin)
                    break;
            }
        }
    }
}
