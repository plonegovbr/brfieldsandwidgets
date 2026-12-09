from . import AURORA_PROFILE
from . import DEFAULT_PROFILE
from . import VOLTO_PROFILE
from demo import PACKAGE_NAME
from plone import api

import pytest


class TestSetupInstall:
    @pytest.fixture(autouse=True)
    def _setup(self, portal) -> None:
        self.portal = portal

    def test_demo_installed(self, installer):
        """The demo project is installed."""
        assert installer.is_product_installed(PACKAGE_NAME) is True

    def test_addon_installed(self):
        """The default profile of the demo installs the add-on."""
        assert api.addon.get("plonegovbr.brfields").flags == ["installed"]

    def test_browserlayer(self, browser_layers):
        """Test that IBrowserLayer is registered."""
        from demo.interfaces import IBrowserLayer

        assert IBrowserLayer in browser_layers

    def test_latest_version(self, profile_last_version):
        """Test latest version of default profile."""
        assert profile_last_version(DEFAULT_PROFILE) == "1000"

    @pytest.mark.parametrize("profile_id", [VOLTO_PROFILE, AURORA_PROFILE])
    def test_frontend_profile_not_installed(self, setup_tool, profile_id: str):
        """The default profile applies neither frontend profile."""
        assert setup_tool.getLastVersionForProfile(profile_id) == "unknown"

    def test_demo_type_installed(self):
        """The default profile adds the demo content type, for both sites."""
        types_tool = api.portal.get_tool("portal_types")
        assert "DemoContent" in types_tool.objectIds()

    def test_displayed_types(self):
        """The demo type is listed in the navigation."""
        displayed = api.portal.get_registry_record("plone.displayed_types")
        assert "DemoContent" in displayed
