from . import PORTAL_TYPE
from demo.content.demo import DemoContent
from plone import api

import pytest


AURORA_PROFILE = "demo:aurora"


@pytest.mark.portal(profiles=[AURORA_PROFILE])
class TestAuroraProfile:
    @pytest.fixture(autouse=True)
    def _setup(self, portal) -> None:
        self.portal = portal

    def test_profile_version(self, profile_last_version):
        """The aurora profile is installed."""
        assert profile_last_version(AURORA_PROFILE) == "1000"

    def test_plone_volto_aurora(self, setup_tool):
        """The aurora profile configures the site for Plone Aurora."""
        version = setup_tool.getLastVersionForProfile("plone.volto:aurora")
        assert version != "unknown"

    def test_volto_profile_not_installed(self, setup_tool):
        """The aurora profile does not apply the volto profile."""
        assert setup_tool.getLastVersionForProfile("demo:volto") == "unknown"

    def test_example_content(self):
        """The example content is imported."""
        content = self.portal["exemplo"]
        assert isinstance(content, DemoContent)
        assert content.cnpj == "00000000000191"
        assert content.estado == "SP"
        assert api.content.get_state(content) == "published"

    def test_site_blocks(self):
        """The site root has its blocks in the main region, as Aurora reads them."""
        main = self.portal.blocks["main"]
        assert main["@type"] == "plate"
        listing = [item for item in main["value"] if item.get("@type") == "listing"]
        assert len(listing) == 1
        query = listing[0]["querystring"]["query"]
        assert query[0]["v"] == [PORTAL_TYPE]
